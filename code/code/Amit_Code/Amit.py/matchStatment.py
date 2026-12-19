
day = 4
match day:
  case 1:
    print("Monday")
  case 2:
    print("Tuesday")
  case 3:
    print("Wednesday")
  case 4:
    print("Thursday")
  case 5:
    print("Friday")
  case 6:
    print("Saturday")
  case 7:
    print("Sunday")


day = 4
match day:
  case 6:
    print("saturday")
  case 7: 
    print("sanday")
  case _:
    print("looking forword to the weekend")

day = 4
match day:
  case 1|2|3|4|5:
    print("today is weekday")
  case 6|7:
    print("today is weekend")

month= 4
day = 4
match day:
  case 1|2|3|4|5 if month == day:
    print("weekday of april")
  case 1|2|3|4|5 if month == day:
    print("weekday of may")