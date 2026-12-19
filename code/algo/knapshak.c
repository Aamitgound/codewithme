#include<stdio.h>
#include<conio.h>
struct Node{
    int data;
    struct Node *next;
    
};
int main(){
    struct  Node *head=NULL;
    struct Node one,two,three;

    one.data=10;
    two.data=20;
    three.data=30;

    head=&one;
    one.next=&two;
    two.next=&three;
    three.next= NULL;
    
    printf("\n head ->");

    while (head != NULL)
    {
        printf("%d ->",head->data);
        head=head->next;
    }
    printf("Null");
    return 0;
    
}