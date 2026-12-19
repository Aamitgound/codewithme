import json
# a = '{"name":"jon", "age":20}'

# b = json.loads(a)

# print(b)

# x = {
#     "name":"jon",
#     "age":"20",
#     "add":"delhi"
# }

# y = json.dumps(x)

# print(y)

# x = {
#   "name": "John",
#   "age": 30,
#   "married": True,
#   "divorced": False,
#   "children": ("Ann","Billy"),
#   "pets": None,
#   "cars": [
#     {"model": "BMW 230", "mpg": 27.5},
#     {"model": "Ford Edge", "mpg": 24.1}
#   ]
# }

# print(json.dumps(x, indent=5))

data = '{"name": "Shubham", "age": 25, "city": "Pune"}'

person = json.loads(data)

print(person["name"])  
json_data = json.dumps(person, indent=6)
print(json_data)


