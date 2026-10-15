class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None

class Queu:
    def __init__(self):
        self.front = None
        self.rear = None
        self._size = 0

    def enqueu(self, value):
        new = Node(value)
        self._size += 1

        if not self.front:
            self.front = new
            self.rear = new
            return
        
        self.rear.siguiente = new
        self.rear = self.rear.siguiente

    def dequeu(self):
        if not self.front:
            return
        self._size -= 1
        
        if not self.front.siguiente:
            actual = self.front
            self.front = None
            self.rear = None
            return actual.value
        
        actual = self.front
        self.front = self.front.siguiente
        return actual.value

    def mostrar(self):
        if not self.front:
            print("front: ", self.front)
            print("rear: ", self.rear)
            return

        actual = self.front

        while actual:
            print(actual.value, end=" => ")
            actual = actual.siguiente
        print("None")

        print("front: ", self.front.value)
        print("rear: ", self.rear.value)

    def peek(self):
        if not self.front:
            return
        return self.front.value

    def size(self):
        return self._size

    def isEmpty(self):
        return self.front == None



   
 

q = Queu()
print(q.size())
q.dequeu()
print(q.size())
print(q.isEmpty())