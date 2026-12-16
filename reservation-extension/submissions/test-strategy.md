## test strategy
| test level | priority | Risk |

01- API - very High - unauthorized extention
02- integration - very High - Incorrect data presistance
03- API - very High -  out of campus date and time
04- API - High -  reservation duration out of range (120 min)
05- API - High - conflict between already confirmed reservation and extended reservation
06- API - High - requested end before the stored end
07- API - High - different room reservation blocked extend reservation
08- API - High - accepted extention during the booking


## Test design
| ID | AC | Level | Preconditions / input | Expected result |

01- AC01 - API - non_owner - 403
02- AC02 - API - request from owner of a running booking for extention - 422
03- AC03 - API - requested end before the stored end - 422
04- AC03 - API - before campus operation time - 422
05- AC03 - API - after campus operation time - 422
06- AC03 - API - out of campus date (in weekend) - 422
07- AC03 - API - out of campus date (in weekend) and time - 422
08- AC03 - API - exceeded time limit - 422
09- AC04 - API - request for extention conflicts with next reservation - 409
10- AC04 - API - request for extention after the next reservation was cancelled - 200
11- AC04 - API - request for extention in the same time as a confirmed reservation in another room - 200 |
12- AC08 - API - request for extention after an ended previous extention - 200
13- AC03 - API - request for extention with no end date - 400
14- AC04 - API - request for extention of a non_existing reservation - 404
15- AC04 - API - request for extention reservation but for a different room - 403
16- AC07 - integration - succesfull extention/failed audit - 500/check resrvation not edited
17- AC05 - integratio - succesfull extention - 200/check changed end field for reservation and that other fields remain unchanged

