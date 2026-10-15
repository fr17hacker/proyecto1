class Node:
    def __init__(self, value):
        self.value = value
        self.right = None
        self.left = None


root = Node("A")

root.left = Node("B")
root.right = Node("C")

root.left.left = Node("D")
root.left.right = Node("E")

root.right.left = Node("F")
root.right.right = Node("g")

root.right.left.left = Node("Y")
root.right.left.right = Node("U")

root.right.right.left = Node("R")
root.right.right.right = Node("P")

print(root.left)


def inorder(node):
    if node:
        inorder(node.left)
        print(node.value)
        inorder(node.right)

def preorder(node):
    if node:
        print(node.value)
        preorder(node.left)
        preorder(node.right)

def postorder(node):
    if node:
        postorder(node.left)
        postorder(node.right)
        print(node.value)


print(" inorder")
inorder(root)

print(" ")
print(" Preorder")
preorder(root)

print(" ")
print(" postorder")
postorder(root)