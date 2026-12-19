#include <stdio.h>

int prime(int num) {
  int isprime = 1;
  for (int i = 2; i < num; i++) {
    if (num % i == 0) {
      isprime = 0;
    }
  }
  return isprime;
}

int main() {
  //   int num;
  //   scanf("%d", &num);
  //
  //   if (isprime == 1) {
  //     printf("\n value is prime");
  //   } else {
  //     printf_s("\n not prime");
  //   }

  for (int i = 0; i < 100; i++) {
    if (prime(i)) {
      printf("%d is prime \n", i);
    }else {
      printf("%d is not prime \n", i);
    
    }
  }

  return 0;
}
