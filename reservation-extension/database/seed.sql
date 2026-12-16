INSERT INTO students VALUES ('alice','Alice Morgan'),('bob','Bob Chen');
INSERT INTO rooms VALUES ('R101','Maple Nook'),('R102','Cedar Commons'),('R103','Willow Studio');
INSERT INTO reservations VALUES
('BK-101','alice','R102',unixepoch('2027-03-18T10:00:00Z')*1000,unixepoch('2027-03-18T11:00:00Z')*1000,3,'CONFIRMED',unixepoch('2027-03-18T08:00:00Z')*1000),
('BK-102','bob','R103',unixepoch('2027-03-18T12:00:00Z')*1000,unixepoch('2027-03-18T13:00:00Z')*1000,2,'CONFIRMED',unixepoch('2027-03-18T08:00:00Z')*1000),
('BK-103','alice','R101',unixepoch('2027-03-18T15:00:00Z')*1000,unixepoch('2027-03-18T16:00:00Z')*1000,1,'CANCELLED',unixepoch('2027-03-18T08:00:00Z')*1000);
