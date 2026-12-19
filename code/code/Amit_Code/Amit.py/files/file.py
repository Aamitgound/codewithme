while True:
    UserChoice = int(input("What do you want to do : \n 1) Add, 2) Complete, 3) Show all, 4) Close :"))
    if UserChoice == 1:
        User_todo = input("What to do :")
        with open("files/file1.txt", "a") as f:
            f.write(User_todo + "\n")
            print("Todo add successfully")
    elif UserChoice == 2:
        print("Completing Todo")
    elif UserChoice == 3:
        with open("files/file1.txt") as f:
            file = f.readlines()
            print(file)
        print("Showing all Todo")
    elif UserChoice == 4:
        f.close()
        print("Closing Todo App")
    else:
        print("Invalid Choice !")