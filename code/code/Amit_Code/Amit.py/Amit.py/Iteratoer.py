
# tuple = ("banana", "apple", "cherry")
# myit = iter(tuple)

# print(next(myit))
# print(next(myit))
# print(next(myit))



# tuple = "banana"
# myit = iter(tuple)

# print(next(myit))
# print(next(myit))
# print(next(myit))
# print(next(myit))
# print(next(myit))
# print(next(myit))



# tuple = ("banana", "apple", "cherry")

# for x in tuple:
#     print(x)



# tuple = "banana"

# for x in tuple:
#     print(x)


# class Number:
#     def __iter__(self):
#         self.a = 1

#         return self

#     def __next__(self):
#         x = self.a
#         self.a += 1
#         return x
    
# myclass = Number()
# myit = iter(myclass)

# print(next(myit))
# print(next(myit))
# print(next(myit))
# print(next(myit))
# print(next(myit))


# class Number:
#     def __iter__(self):
#         self.a = 1
#         return self
#     def __next__(self):
#         if self.a <= 100 :
#             x = self.a
#             self.a += 1
#             return x
#         else:
#             raise StopIteration
        
# myclass = Number()
# myit = iter(myclass)

# for x in myit:
#     print(x) 