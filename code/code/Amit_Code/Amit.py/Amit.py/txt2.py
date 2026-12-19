
# class Payment:
#     def pay(self, amount):
#         return f"pay{amount}"
    
# class CreditCard(Payment):
#     def pay(self, amount):
#         return f"paid {amount} using credit card"
    
# class PayPal(Payment):
#     def pay(self, amount):
#         return f"paid {amount} using PayPal"
    
# class UPI(Payment):                          n 
#     def pay(self, amount):
#         return f"paid {amount} using UPI"
    

# methods = [CreditCard(), PayPal(), UPI()]

# for m in methods:
#     print(m.pay(500))



class Employee:
    def work(self):
        return "Employee is working"
    
class Development(Employee):
    def work(self):
        return "Development is writing code"
    
class Designer(Employee):
    def work(self):
        return "Designer is creating UI/UX"
    
class Manger(Employee):
    def work(self):
        return "Maneger is managing the team"
    

employees = [Development(), Designer(), Manger()]

for e in employees:
    print(e.work())