
x =300

# def myfun():
#     x=200
#     print(x)

# myfun()
# print(x)

# def fun():
#     global y
#     y = 400
# fun()
# print(y)

x = "global variable"  # Global scope

def outer_function():
    x = "enclosed variable"  # Enclosed scope
    
    def inner_function():
        x = "local variable"  # Local scope
        print("Inner:", x)  
    
    inner_function()
    print("Outer:", x)

outer_function()
print("Global:", x)
