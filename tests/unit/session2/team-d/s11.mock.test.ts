/** Session 2 / S11 / MyReservationsService */
import { test, expect } from "vitest";
import { MyReservationsService } from "../../../../src/application/my-reservations-service.js";
import {
  makeMockDependencies,
  sampleBooking,
} from "../../../support/service-fixtures.ts";

// Helper function to set up the service and mock data for a single user (alice)
function setupTest() {
  const { bookingRepository } = makeMockDependencies();
  const service = new MyReservationsService(bookingRepository);

  // All mock bookings belong to 'alice' to isolate the status filter logic
  const mockBookings = [
    { ...sampleBooking, id: "1", userId: "alice", status: "CANCELLED" },
    { ...sampleBooking, id: "2", userId: "alice", status: "CONFIRMED" },
  ];

  (bookingRepository.findAll as any).mockResolvedValue(mockBookings);

  return { service, bookingRepository };
}

// 1. Test filtering by CANCELLED status
test("listForUser_CancelledFilter_ShouldReturnCancelledOnly", async () => {
  // Arrange
  const { service, bookingRepository } = setupTest();

  // Act
  const result = await service.listForUser("alice", "CANCELLED");

  // Assert
  expect(result).toHaveLength(1);
  expect(result[0].id).toBe("1");
  expect(result[0].status).toBe("CANCELLED");

  // Verify the repository was actually queried
  expect(bookingRepository.findAll).toHaveBeenCalled();
});

// 2. Test filtering by CONFIRMED status
test("listForUser_ConfirmedFilter_ShouldReturnConfirmedOnly", async () => {
  // Arrange
  const { service } = setupTest();

  // Act
  const result = await service.listForUser("alice", "CONFIRMED");

  // Assert
  expect(result).toHaveLength(1);
  expect(result[0].id).toBe("2");
  expect(result[0].status).toBe("CONFIRMED");
});

// 3. Test "ALL" status (No filter applied)
test("listForUser_NoStatusProvided_ShouldReturnAllUserBookings", async () => {
  // Arrange
  const { service } = setupTest();

  // Act
  // We omit the second parameter to simulate the "ALL" / Default view
  const result = await service.listForUser("alice");

  // Assert
  // Should return both bookings since no status filter is applied
  expect(result).toHaveLength(2);

  // Because the service sorts by 'start' descending, we just verify both exist
  expect(result.some((b) => b.id === "1")).toBe(true);
  expect(result.some((b) => b.id === "2")).toBe(true);
});
