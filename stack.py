class Node:
    def __init__(self, value):
        self.value = value
        self.siguiente = None


class Stack:
    def __init__(self):
        self.top = None
        self.size = 0

    def push(self, value):
        new = Node(value)
        self.size += 1 

        if not self.top:
            self.top = new
            return

        else:
            new.siguiente = self.top
            self.top = new

    def pop(self):
        actual = self.top
        if not actual:
            return
        self.size -= 1
        
        self.top = self.top.siguiente
        return actual.value
    
    def peek(self):
        if self.top is None:
            return
        return self.top.value

    def isEmpty(self):
        return self.top == None

    def siz(self):
        return self._size
            
            

s = Stack()
s.push(10)
s.push(20)
s.push(30)
s.pop()
print(s.peek())
s.pop()
s.pop()
s.pop()
print("top : ", s.peek())
print("size : ", s.siz())