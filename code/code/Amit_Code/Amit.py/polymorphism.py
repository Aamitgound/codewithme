
# class Vehicle:
#     def __init__(self, brand, modle):
#         self.brand = brand
#         self.modle = modle

#     def move(self):
#         print("Move")

# class car(Vehicle):
#     pass

# class boat(Vehicle):
#     def move(self):
#         print("sail")

# class plane(Vehicle):
#     def move(self):
#         print("fly")

# car1 = car("foard", "Mustang")
# boat1 = boat("foard", "Mustang")

# for x in (car1, boat1):
#     print(x.brand)
#     print(x.modle)
#     x.move()

class person:
    def __init__(self, name, section):
        self.name = name
        self.section = section

    def call(self):
        print("pr")

class ab(person):
    pass

class mon(person):
    def call(self):
        print("pr")

m1 = ab("titu", "smith")
s1 = mon("suny", "parmer")

for x in (m1, s1):
    print(x.name)
    print(x.section)
    x.call()
        