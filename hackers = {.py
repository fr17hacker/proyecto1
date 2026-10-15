hackers = {
    1: {"nombre": "Carlos", "codigo": "1772", "cargo": "Ataque phishing"},
    2: {"nombre": "Alita", "codigo": "3354", "cargo": "Ingeniería social"},
    3: {"nombre": "Juan", "codigo": "4658", "cargo": "Creador de malware"}
}

def mostrar_agente(agente):
    print("\n--- INFORMACIÓN DEL AGENTE ---")
    for clave, valor in agente.items():
        print(clave, ":", valor)

print("==============================================")
print("== INFORMACION DE AGENTES DE CYBERSEGURIDAD ==")
print("==============================================")

codigo = input("Ingrese su código: ")

encontrado = False

for agente in hackers.values():
    if codigo == agente["codigo"]:
        mostrar_agente(agente)
        encontrado = True
        break

if not encontrado:
    print("\nCódigo no registrado")

    opcion = input("¿Deseas registrarte? (Y/N): ").upper()

    if opcion == "Y":
        nombre = input("Ingrese su nombre: ")
        cargo = input("Ingrese su cargo: ")
        nuevo_codigo = input("Cree su código: ")

        nuevo_id = max(hackers.keys()) + 1

        hackers[nuevo_id] = {
            "nombre": nombre,
            "codigo": nuevo_codigo,
            "cargo": cargo
        }

        print("\nRegistro exitoso ✅")
        print("⚠️ No compartas tu código con nadie")
           
    else:
        print("Proceso finalizado")

codigo = input("Ingrese su código: ")

encontrado = False

for agente in hackers.values():
    if codigo == agente["codigo"]:
        mostrar_agente(agente)
        encontrado = True
        break

if not encontrado:
    print("\nCódigo no registrado")

    opcion = input("¿Deseas registrarte? (Y/N): ").upper()

    if opcion == "Y":
        nombre = input("Ingrese su nombre: ")
        cargo = input("Ingrese su cargo: ")
        nuevo_codigo = input("Cree su código: ")

        nuevo_id = max(hackers.keys()) + 1

        hackers[nuevo_id] = {
            "nombre": nombre,
            "codigo": nuevo_codigo,
            "cargo": cargo
        }

        print("\nRegistro exitoso ✅")
        print("⚠️ No compartas tu código con nadie")

    else:
        print("Proceso finalizado")
