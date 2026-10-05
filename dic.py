cliente = {
    "nombre" : "juan",
    "apellido" : "pablo",
    "edad" : 20,
    "tabajo" : "albanil"
}

print(cliente.values())

c = input("cual es tu ciudad: ")
cliente["ciudad"] = c
cliente.pop("nombre")
for o, r in cliente.items():
    print(o ,":", r)
