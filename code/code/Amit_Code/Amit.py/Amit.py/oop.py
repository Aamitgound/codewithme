
# class student:
#     def __init__(self, name, marks):
#         self.name = name
#         self.marks = marks

#     def welcome(self):
#         print("welcome student,", self.name)

#     def get_marks(self):
#         return self.marks
    

# s1 = student("karan", 97)
# s1.welcome()
# print(s1.get_marks())


# class student:
#     def __init__(self, name, marks):
#         self.name = name
#         self.marks = marks

#     def get_avg(self):
#         sum = 0
#         for val in self.marks:
#             sum += val
#         print("hi", self.name, "your avg score is:- ", sum/3)
    

# s1 = student("tomy stark", [99 ,98, 97])
# s1.get_avg()

# s1.name ="ironman"
# s1.get_avg()


# class Account:
#     def __init__(self, bal, acc):
#         self.balance = bal
#         self.account = acc

#     def debit(self, amount):
#         self.balance -= amount
#         print("Rs.", amount, "was debited")
#         print("total balance = ", self.get_balance())

#     def cradit(self, amount):
#         self.balance += amount
#         print("Rs.", amount, "was credited")
#         print("total balance = ", self.get_balance())

#     def get_balance(self):
#         return self.balance
    

# acc1 = Account(10000, 12345)
# acc1.debit(1000)
# acc1.cradit(500)


# **str method**

# class person:
#     def __init__(self, name, age):
#         self.name = name
#         self.age = age

#     def __str__(self):
#         return f"{self.name}({self.age})"
    
# p1=person("tomy", 32)
# print(p1)

# class person:
#     def __init__(self, name, age):
#         self.name = name
#         self.age = age

#     def myfunc(self):
#         print("Hello my name is " + self.name )


# p1 =person("tomy", 32)
# p1.myfunc()


class person:
    x = 10 
    y = 9

p1 = person()
print(p1.x)
print(p1.y)