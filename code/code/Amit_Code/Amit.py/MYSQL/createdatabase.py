import mysql.connector

mydb = mysql.connector.connect(
  host="localhost",
  user="root",
  password="",
  database="datahub"
)
mycursor= mydb.cursor()

# mycursor.execute("CREATE DATABASE datahub")
# mycursor.execute("SHOW DATABASES")
mycursor.execute("SHOW TABLES")
# mycursor.execute("CREATE TABLE emplyee(emp_id INT AUTO_INCREMENT PRIMARY KEY, emp_name VARCHAR(100), emp_number INT, emp_address VARCHAR(100))")
# mycursor.execute("SHOW TABLES")
# mycursor.execute("DESC emplyee")

# mycursor.execute("SELECT * FROM emplyee")

# myresult = mycursor.fetchall()  


for x in mycursor:
  print(x)


# sql = "INSERT INTO emplyee(emp_id, emp_name, emp_number, emp_address) VALUES (%s, %s, %s, %s)"
# val = ("107", "Amit", "12345", "Pune")
# mycursor.execute(sql, val)

# mydb.commit()
# print(mycursor.rowcount, "record inserted.")

# sql = "INSERT INTO emplyee(emp_id, emp_name, emp_number, emp_address) VALUES (%s, %s, %s, %s)"
# val = ("202", "aman", "57687687", "delhi")
# mycursor.execute(sql, val)

# mydb.commit()
# print(mycursor.rowcount, "record inserted.")

