#include <stdio.h>

int main(){
    
    int temp;
    
    int arr[14]={10,2,3,8,5,7,4,1,11,6,12,9,14,13};
    
    for (int i = 0; i < 12; i++)
    {
        for (int j = 0; j < i+2; j++)
        {
            if (arr[j]>arr[j+1])
            {
                temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
            
        }
        
    }
    for (int i = 0; i < 14; i++)
    {
        printf("%d ", arr[i]);
    }
    
    

    return 0;
}