
class Customer:
    def __init__(self, name, email):
        self.name = name
        self.email = email

    def get_discount(self, total_amount):
        return 0
    
    def get_customer_type(self):
        return "Regular"
    
    def __str__(self):
        return f"Name: {self.name}, email: {self.email}, type: {self.get_customer_type()}"
    
    def display_info(self):
        print(str(self))


class MemberCustomer(Customer):
    def get_discount(self, total_amount):
        return total_amount * 0.10
    
    def get_customer_type(self):
        return "Member"
    
class VIPCustomer(Customer):
    def get_discount(self, total_amount):
        return total_amount * 0.20
    
    def get_customer_type(self):
        return "VIP"
    
    def access_vip_lounge(self):
        print(f"{self.name} has access to the VIP lounge.")


def main():
    custumers = [
        Customer("Suhail", "suhail@gmail.com"),
        MemberCustomer("waseem", "waseem@gmail.com"),
        VIPCustomer("Shaoib", "shaoib@gmail.com")
    ]
    
    total_purchase = 1000

    for customer in custumers:
        customer.display_info()
        discount = customer.get_discount(total_purchase)
        final_amount = total_purchase - discount
        print(f"total purchase: ${total_purchase}")
        print(f"Discount: ${discount}")
        print(f"final Amount to pay: ${final_amount}")

        if isinstance(customer, VIPCustomer):
            customer.access_vip_lounge()

        print("_" * 55, "\n")

if __name__ == "__main__":
    main()

# class Customer:
#     def __init__(self, name, email):
#         self.name = name
#         self.email = email

#     def get_discount(self, total_amount):
#         return 0
    
#     def get_customer_type(self):
#         return "Regular"
    
#     def __str__(self):
#         return f"Name: {self.name}, Email: {self.email}, Type: {self.get_customer_type()}"
    
#     def display_info(self):
#         print(str(self))


# class MemberCustomer(Customer):
#     def get_discount(self, total_amount):
#         return total_amount * 0.10
    
#     def get_customer_type(self):
#         return "Member"
    

# class VIPCustomer(Customer):
#     def get_discount(self, total_amount):
#         return total_amount * 0.20
    
#     def get_customer_type(self):
#         return "VIP"
    
#     def access_vip_lounge(self):
#         print(f"{self.name} has access to the VIP lounge.")


# def main():
#     customers = [
#         Customer("Suhail", "suhail@gmail.com"),
#         MemberCustomer("Waseem", "waseem@gmail.com"),
#         VIPCustomer("Shoaib", "shaoib@gmail.com")
#     ]
    
#     total_purchase = 1000

#     for customer in customers:
#         customer.display_info()
#         discount = customer.get_discount(total_purchase)
#         final_amount = total_purchase - discount
#         print(f"Total Purchase: ${total_purchase:.2f}")
#         print(f"Discount: ${discount:.2f}")
#         print(f"Final Amount to Pay: ${final_amount:.2f}")

#         if isinstance(customer, VIPCustomer):
#             customer.access_vip_lounge()

#         print("-" * 40, "\n")


# if __name__ == "__main__":
#     main()
