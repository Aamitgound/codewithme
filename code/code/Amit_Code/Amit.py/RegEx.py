
import re

txt = "hello evryon I am tony"
x = re.search('^h.*y$',txt)
 
if x:
    print("Present")
else :
    print("why")  
    
    