class Node:
    def __init__(self, value):
        self.valor = value
        self.left = None
        self.right = None

    def buscar(self, value):
        class BTS:
            def __init__(self):
                self.root = None

            def insertar(self, value):
                if self.root is None:
                    self.root = Node(value)
                else:
                    self.insertar_recursivo(self.root, value)

            def insertar_recursivo(self, nodo_acual, value):
                if value < nodo_acual.value:
                    if nodo_acual.left is None:
                        nodo_acual.left = Node(value)
                    else:
                          self.insertar_recursivo(nodo_acual.left, value)
                          
                else:
                    if nodo_acual.right is None:
                        nodo_acual.right = Node(value)
                    else:
                          self.insertar_recursivo(nodo_acual.right, value)

                return self.buscar_recursivo(self.root, value)
            
            def buscar_recursivo(self, nodo_acual ,value):
                if nodo_acual is None or nodo_acual.value == value:
                    return nodo_acual
                if value < nodo_acual.value:
                    return self.buscar_recursivo(nodo_acual.left, value)
                else:
                    return self.buscar_recursivo(nodo_acual.right, value)
                
c = Node()
c.buscar(3)