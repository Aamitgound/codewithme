import mysql.connector

mydb = mysql.connector.connect(
  host="localhost",
  user="root",
  password="",
  database="datahub1"
)


mycursor = mydb.cursor()

sql = "SELECT * FROM emplyee GROUP BY emp_name"

mycursor.execute(sql)

myresult = mycursor.fetchall()

for x in myresult:
  print(x)