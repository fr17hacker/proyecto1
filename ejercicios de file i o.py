# ejercicios de fille i/o
# 1
with open("saludo.txt", "w") as saludo:
    saludo.write("saludo")

with open("saludo.txt", "r") as saludo:
    contenido = saludo.read()
    print(contenido)

with open("saludo.txt", "a") as saludo:
    saludo.write("\naprendiendo")

with open("saludo.txt", "r") as saludo:
    contenido = saludo.read()
    print(contenido)

# 2
with open("nombre,txt", "w") as nom:
    nom.write("")
e = 0
a = input("entra un nombre1: ")
b = input("entra un nombre2: ")
c = input("entra un nombre3: ")

with open("nombre.txt", "a") as nombre:
    nombre.write("\n" + a + "\n" + b + "\n" + c + "\n")

with open('nombre.txt', "r") as nombre:
    contenido = nombre.read()
    print(contenido.strip())

with open("nombre.txt", "r") as nombre:
    v = nombre.readlines()
    print("cantidad:", len(v) - 1)

# 3

hackers = {
    1: {"nombre" : "juan", "edad" : 12, "cargo" : "programador"},
    2: {"nombre" : "carlos", "edad" : 16, "cargo" : "hacker"}
}

print("==========")
print("bienbenido")
print("==========")

r = input("ingresa tu nombre : ").lower()

if r == hackers[1]["nombre"].lower():
    print(hackers[1].items())

elif r == hackers[2]["nombre"].lower():
    print(hackers[2].items())

else:
    print("este nombre no esta registrado")
    
    c = input("quieres registrarlo (s/N): ").lower()
    
    if c == "N".lower():
        print("asta luego...")
    
    elif c == "s".lower():
        print("comensando proceco de registro.....")
        a = input("cual es tu nombre: ")
        b = input("cual es tu edad: ")
        c = input("cual es tu cargo(trabajo): ")
        print("\nguardando informacion....")
        hackers[3] = {"nombre" : a, "edad" : b, "cargo" : c}
        print("informaciones guardadas")
        for o,r in hackers[3].items():
            print(o ,"=", r)

with open("hackers.txt", "a") as p:
    p.write("\n" + hackers[1].items())

with open("hackers.txt", "r") as p:
    contenido = p.read()
    print(contenido)