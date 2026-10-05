hackers = {
    1: {"nombre" : "carlos" , "codigo" : "1772" , "cargo" : "ataque fishing"},
    2: {"nombre" : "alita" , "codigo" : "3354" , "cargo" : "ingenieria social"},
    3: {"nombre" : "juan" , "codigo" : "4658" , "cargo" : "creador de malware"}
}


print("==============================================")
print("== INFORMACION DE AGENTES DE CYBERSEGURIDAD ==")
print("==============================================")

usuario = input("=ingrese su codigo: ")

if usuario == hackers[1]["codigo"]:
    for f, r in hackers[1].items():
        print(f, "=" ,r)
        break

elif usuario == hackers[2]["codigo"]:
    for w, t in hackers[2].items():
        print(w, "=" ,t)
        break

elif usuario == hackers[3]["codigo"]:
    for y, u in hackers[3].items():
        print(y, "=" ,u)
        break

else:
    print("\nNo estas registrado este codigo")
    while True:
        try:
            nuevo = input("si quieres registrarte pulsa Y y enter y si no quieres pulsa N y enter: ").upper()
            if nuevo == "N":
                print("ok")
                break
            else:
                print("comensemos")
        except ValueError:
            print("error debes escoger una opcion")


        hackers[4] =  {"nombre" : input("ingrese su nombre: ") , "codigo" : 1009 , "cargo" : input("ingrese su cargo: ")}
    
        print("su codigo es: 1009" \
        "\nno dejes que nadie obtenga su codigo, si lo obtienen tendaran acceso a toda tu informacion")
        break

print("==============================================")
print("== INFORMACION DE AGENTES DE CYBERSEGURIDAD ==")
print("==============================================")

usuario = input("=ingrese su codigo: ")

if usuario == hackers[1]["codigo"]:
    for f, r in hackers[1].items():
        print(f, "=" ,r)

elif usuario == hackers[2]["codigo"]:
    for w, t in hackers[2].items():
        print(w, "=" ,t)

elif usuario == hackers[3]["codigo"]:
    for y, u in hackers[3].items():
        print(y, "=" ,u)
elif usuario == hackers[4]["codigo"]:
    for p, v in hackers[4].items():
        print(p, "=" ,v)

else:
    print("\nNo estas registrado este codigo")

while True:
    try:
        nuevo = input("si quieres registrarte pulsa Y y enter y si no quieres pulsa N y enter: ").upper()
        if nuevo == "N":
            print("ok")
            break
        elif nuevo == "Y":
            print("comensemos")
        else:
            print("escoje una opcion valida")
    except ValueError:
        print("error debes escoger una opcion")

    hackers[4] =  {"nombre" : input("ingrese su nombre: ") , "codigo" : 1009 , "cargo" : input("ingrese su cargo: ")}
    
    print("su codigo es: 1009" \
    "\nNo dejes que nadie obtenga su codigo, si lo obtienen tendaran acceso a toda tu informacion")
    break