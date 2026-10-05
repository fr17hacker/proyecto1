import os 
ar = input("cual archivo quieres eliminar: ")
try:
    os.remove(ar)
    print(f"el archivo {ar} fue eliminado exitosamente")
except FileNotFoundError:
    print(f"el arcivo {ar} no fue encontrado")
except PermissionError:
    print("no tienes permiso para eliminar este archivo")