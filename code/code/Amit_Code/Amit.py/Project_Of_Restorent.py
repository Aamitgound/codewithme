menu = {
    'pizza':40,
    'pasta':50,
    'Burger':60,
    'salad':70,
    'Coffee':80
}
# Greet
print("Welcom to our Restorent")
print("pizza: Rs40\npasta: Rs50\nBurger: Rs60\nsalad: RS70\nCoffee: Rs80")

order_total = 0

item_1 = input("Enter your order :- ")
if item_1 in menu:
    order_total += menu[item_1]
    print(f"Your item {item_1} has been added to your order")
    
else:
    print(f"Oreder item {item_1} is not avaialable yet!")

item_2 = ""
while True:   
    another_order = input("Do you want to add another item? (Yes/No):- ")
    if another_order == "yes":
        item_2 = input("Enter the name of second item :- ")
        if item_2 in menu:
            order_total += menu[item_2]
            print(f"Item {item_2} has been ordered")
        else:
            print(f"Oreder item {item_2} is not avaialable!")
            
    if another_order == "no":
        print(f"Your oreder is prepairing")
        break
            
print(f"The total amount of items to pay is {order_total}")