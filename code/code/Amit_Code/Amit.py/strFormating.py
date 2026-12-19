# price=9999
# txt=f"the price is {price:.2f} doller"
# print(txt)

# text=f"the price is {price:,} doller"
# print(text)

# a=f"the price is {price + (price * price):,} doller"
# print(a)

# fruit="banana"
# b=f"the price  of {fruit.upper()} is {(price + price) if price>10000 else (price * price):,} doller"
# print(b)

def myfun(x):
    return x * 3000

txt = f"the price is {myfun(100504015.54215):.600000f} doller"
print(txt)

quantity = 3
itemno = 567
price = 49
myorder = "I want {0} pieces of item number {1} for {2:.2f} dollars."
print(myorder.format(quantity, itemno, price))

age = 36
name = "John"
txt = "His name is {1}. {1} is {0} years old."
print(txt.format(age, name))

