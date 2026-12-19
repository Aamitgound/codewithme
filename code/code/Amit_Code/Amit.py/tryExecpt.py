
# try:
#     print(x)
# except:
#     print("not define")      
    
# try:
#     print(x)
# except ValueError:
#     print("exeption error")
# except:
#     print("not define")
# finally:
#     print("I think wrong")

# try:
#     f = open("define.txt")
#     try:
#         f.write("lorum Ipsum")
#     except:
#         print("worng")
#     finally:
#         f.close()
# except:
#     print("not define")


x = -1

if x < 0:
    raise Exception("Sorry")