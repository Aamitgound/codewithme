#include<stdio.h>

int main(){
    int v;
    scanf("%d", &v);
    int arr[5]={10,20,30,40,50};
    for (int i = 0; i < 5; i++)
    {
        if (v == arr[i])
        {
            printf("\n value found im index %d", i);
            return 0;
        }
        
    }
    printf("\n value not found ");
    

    return 0;
}

