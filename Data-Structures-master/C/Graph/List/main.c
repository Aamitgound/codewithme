// #include <cstdlib>
#include "Graph.h"

int main() {
  GRAPH *g = (GRAPH *)malloc(sizeof(GRAPH));
  char arr[] = {'A', 'B', 'C'};
  GRAPH_init(g, arr, 3);
  printGraph(g);
}
