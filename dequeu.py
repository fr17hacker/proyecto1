class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None
        self.anterior = None

class Dequeu:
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
            self.rear.anterior = None
            return
        new.anterior = self.rear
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
        self.front.anterior = None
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

    def add_front(self, value):
        new = Node(value)
        self._size += 1

        if not self.front:
            self.front = new
            self.rear = new
            return
        new.siguiente = self.front
        self.front.anterior = new
        self.front = new

    def add_rear(self, value):
        self._size += 1
        new = Node(value)

        if not self.front:
            self.front = new
            self.rear = new
            self.rear.anterior = None
            return

        new.anterior = self.rear
        self.rear.siguiente = new
        self.rear = self.rear.siguiente
        return

    def remove_rear(self):
        if not self.front:
            return
        if not self.front.siguiente:
            self._size -= 1
            actual = self.rear
            self.front = None
            self.rear = None
            return actual.value
        self._size -= 1
        actual = self.rear
        self.rear = self.rear.anterior
        self.rear.siguiente = None
        return actual.value

    def peek_front(self):
            if not self.front:
                return
            return self.front.value

    def peek_rear(self):
            if not self.front:
                return
            return self.rear.value
   
 

q = Dequeu()

q.enqueu(10)
q.enqueu(20)
q.enqueu(30)
q.mostrar()

print(q.peek_front())
print(q.peek_rear())