import mysql.connector

mydb = mysql.connector.connect(
    host="localhost",
    user="root",  # use 'user' not 'username'
    password="",
    database="datahub1"
)
mycursor = mydb.cursor()

sql = "SELECT * FROM employee_data ORDER BY emp_id"

mycursor.execute(sql)

myresult = mycursor.fetchall()

for x in myresult:
  print(x)
