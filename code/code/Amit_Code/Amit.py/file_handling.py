# File  Handaling ------
# mode: r- read, w - write,  a - append

# open file

# file = open('exam.txt', 'r')

# read file
# file = open('exam.txt', 'r')
# content = file.read()  #read data 
# print(content)
# file.close()

# readline ---
# file = open('exam.txt', 'r')
# content = file.readline()
# print(content)
# file.close()

# readlines--

# file = open('exam.txt', 'r')
# content = file.readlines()
# print(content)
# file.close()

#  write to a file
# file = open('exam2.txt', 'w')  #to write mod
# file.write("yoyo")
# file.close()


# file = open('exam2.txt', 'a')  #to write mod
# file.write("\nhi.")
# file.close()

# close a file
# using with statment
# with open('exam2.txt', 'r') as file:
#     content = file.read()
#     print(content)

# to delete a file
import os
# os.remove("exam.txt")

file = open('exam2.txt', 'w')
file.write("5")
if os.path.exists("exam.txt"):
    os.remove("exam.txt")
else:
    print("we have")
    print("emty")