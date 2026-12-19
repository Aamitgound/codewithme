
# list =[1, 2, 3, 4, 5]

# list.insert(1, 3)

# list.append(6)

# list.pop(1)

# list.insert(0, 0)

# list.append("hello")

# non = list.copy()

# non.append("you")

# list.pop()

# print(list[1:5])
# print(list)
# print(len(list))
# print(max(list))
# print(min(list))
# print(sum(list))
# print(non)


numbers = []
sum = 0
high = 0
low = 0
lower = 0
grater = 0
i = 0


while True:
    value = int(input("Enter the numbers:- "))
    if i == 0:
        low = value
    numbers.append(value)
    sum += value
    if value > high:
        high = value
    if value < low:
        low = value
    if  value > 5:
        grater +=1
    if value < 5:
        lower += 1

    userChoice = input("Do you want to continue? (y or n): ")

    if userChoice == 'n':
        break
print("grater:- " +str(grater))
print("lower:- " + str(lower))
print("Numbers:- " + str(numbers))
print("Sum:- " + str(sum))
print("Highest:- " +str(high))
print("Lowerest:- " + str(low))