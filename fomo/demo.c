#include <stdio.h>
int main(){
    int f=-1;
    int v,i;
    scanf("%d",v);
    int arr[5]={12,15,20,25,36};
    for (int i = 0; i < 5; i++)
    {
        if (arr[i]==v)
        {
            f=i;
            break;
        }
        
    }
    printf("%d",f);
    if (f>-1)
    {
        printf("\n",f);
    }else{
        printf("\n not match");
    }
    
    return 0;
}