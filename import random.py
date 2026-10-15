import random

# ====== PRESENTATION ======
print("\n🎉 BIENVENUE À CE JEU 🎉")

nom = input("\nQuel est ton nom : ")
age = int(input("Quel est ton âge : "))
annee = int(input("Tu es né en quelle année : "))
mois = int(input("Tu es né en quel mois (1-12) : "))
jour = input("Tu es né quel jour : ")

print("\nDonc tu t'appelles", nom,
      ", tu as", age,
      "ans et tu es né le", jour, "/", mois, "/", annee)

# ====== JEU ======
print("\n🎮 JEU : PIERRE - PAPIER - CISEAUX")

choix = ['pierre', 'papier', 'ciseaux']
gagne = False
tentatives = 0

while not gagne:
    humain = input("\nFais ton choix (pierre / papier / ciseaux) : ").lower()

    if humain not in choix:
        print("❗ Choix invalide, recommence")
        continue

    machine = random.choice(choix)
    tentatives += 1

    print("La machine a choisi :", machine)

    if humain == machine:
        print("🤝 Égalité, on recommence...")
    elif (humain == 'papier' and machine == 'pierre') or \
         (humain == 'pierre' and machine == 'ciseaux') or \
         (humain == 'ciseaux' and machine == 'papier'):
        print("🎉 BRAVO", nom, "! TU AS GAGNÉ 🎉")
        print("Nombre de tentatives :", tentatives)
        gagne = True
    else:
        print("❌ Perdu, essaie encore...")

print("\n🧮 Maintenant, passons aux maths (à venir 😉)")
