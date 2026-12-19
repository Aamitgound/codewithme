

# class Person:
#   def __init__(self, fname, lname):
#     self.firstname = fname
#     self.lastname = lname

#   def printname(self):
#     print(self.firstname, self.lastname)

# x = Person("John", "Doe")
# x.printname()


# class person:
#     def __init__(self, fname, lname):
#         self.fname = fname
#         self.lname = lname

#     def pname(self):
#         print(self.fname, self.lname)

# class student(person):
#     def __init__(self, fname, lname):
#         person.__init__(self, fname, lname)

# x = student("tomy", "stark")
# x.pname()

# **with super function**
# class person:
#     def __init__(self, fname, lname):
#         self.fname = fname
#         self.lname = lname

#     def pname(self):
#         print(self.fname, self.lname)

# class student(person):
#     def __init__(self, fname, lname):
#         super().__init__(fname, lname)

# x = student("tomy", "stark")
# x.pname()


# class person:
#     def __init__(self, fname ,lname):
#         self.fname = fname
#         self.lname = lname
9
#     def pname(self):
#         print(self.fname, self.lname)

# class student(person):
#     def __init__(self, fname, lname, year):
#         super().__init__(fname, lname)
#         self.abcyear = year

#     def web(self):
#         print("welcom", self.fname, self.lname, "to the class of", self.abcyear)

# x = student("tomy", "ley", 1989)
# x.web()

