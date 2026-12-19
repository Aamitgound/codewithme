# import datetime

# x = datetime.datetime.now()
# print(x)
# print(x.year)
# print(x.strftime("%f"))

# print(x.strftime("%j"))
# print(x.second)

# --current date & time---

# from datetime import datetime

# now = datetime.now()
# print("present date & time:- ", now)

# # --today date without time----
# from datetime import date
# today = date.today()
# print("today date :- ", today)

# # --date in format---
# format = datetime.now()
# print("formatted date:- ", today.strftime("%d/%m/%Y"))

# # ----dayname----

# from datetime import datetime
# dayname = datetime.now()
# print("day of week:- ", today.strftime("%A"))
# print("day of week in short:- ", today.strftime("%a"))

# ---calculate age from thier birthday---

# from datetime import date

# birthday = date(2000, 4, 25)
# today = date.today()
# age = today.year - birthday.year - ((today.month, today.day) < (birthday.month, birthday.day))
# print("Age:- ", age)

# from datetime import date

# d1 = date(2025, 1, 1)
# d2 = date(2025, 10, 1)

# diff = d1 - d2

# print("diffrence in day:- ", diff.days)

from datetime import datetime, timedelta
now = datetime.now()
new_time = now - timedelta(hours=2)
print("2 hours ago:", new_time)