import mysql.connector

# Connect to MySQL
mydb = mysql.connector.connect(
    host="localhost",
    user="root",  # use 'user' not 'username'
    password="",
    database="datahub1"
)

mycursor = mydb.cursor()
# mycursor.execute("CREATE DATABASE datahub1")
# mycursor.execute("SHOW DATABASES")
# for x in mycursor:
#     print(x)

# mycursor.execute("CREATE TABLE employee_data(emp_id INT AUTO_INCREMENT PRIMARY KEY, emp_name VARCHAR(100), emp_number INT, emp_address VARCHAR(100))")
# mycursor.execute("SHOW TABLES")
# mycursor.execute("select * from employee_data")
# for x in mycursor:
    # print(x)



# Insert query
sql = "INSERT INTO employee_data(emp_id, emp_name, emp_number, emp_address) VALUES (%s, %s, %s, %s)"
val = ("015", "Amit", "12345", "Pune")
mycursor.execute(sql, val)

mydb.commit()
print(mycursor.rowcount, "record inserted.")
