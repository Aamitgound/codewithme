
# x = lambda a : a * 10

# print(x(2))


# x = lambda a, b : a*b+3
# print(x(5,9))

# def functiion(n):
#     return lambda a : a * n

# mod = functiion(9)

# print(mod(10))

# def function(n):
#     return lambda a : a * n

# tri = function(3)
# double = function(2)

# print(double(10))
# print(tri(10))


def function(k):
    return lambda a: a > k

double=function(3)

print(double(10))