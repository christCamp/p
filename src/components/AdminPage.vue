<template>
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tableau de Bord Administrateur</title>

</head>

    <div class="sidebar">
        <h2>Menu</h2>
        <ul>
            <li><a href="#dashboard">Accueil</a></li>
            <li><a href="#users">Utilisateurs</a></li>
            <li><a href="#settings">Paramètres</a></li>
            <li><a href="#logs">Logs</a></li>
            <li><a href="#reports">Rapports</a></li>
        </ul>
    </div>
    <header>
        <h1>Tableau de Bord Administrateur</h1>
    </header>
    <main>
        <section id="dashboard" class="section">
            <h2>Vue d'ensemble</h2>
            <div class="stats">
                <div class="stat">
                    <h3>Utilisateurs Actifs</h3>
                    <p>1,234</p>
                </div>
                <div class="stat">
                    <h3>Commandes Aujourd'hui</h3>
                    <p>567</p>
                </div>
                <div class="stat">
                    <h3>Revenus</h3>
                    <p>€12,345</p>
                </div>
            </div>
        </section>
        <section id="users" class="section">
            <h2>Gestion des Utilisateurs</h2>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Email</th>
                        <th>Rôle</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Jean Dupont</td>
                        <td>jean@example.com</td>
                        <td>Admin</td>
                        <td><button>Modifier</button> <button>Supprimer</button></td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Marie Curie</td>
                        <td>marie@example.com</td>
                        <td>Utilisateur</td>
                        <td><button>Modifier</button> <button>Supprimer</button></td>
                    </tr>
                </tbody>
            </table>
            <button>Ajouter Utilisateur</button>
        </section>
        <section id="settings" class="section">
            <h2>Paramètres Système</h2>
            <form>
                <label for="site-name">Nom du Site:</label>
                <input type="text" id="site-name" value="Mon Site"><br><br>
                <label for="email">Email Admin:</label>
                <input type="email" id="email" value="admin@example.com"><br><br>
                <button type="submit">Sauvegarder</button>
            </form>
        </section>
        <section id="logs" class="section">
            <h2>Logs Système</h2>
            <p>Voici les derniers logs :</p>
            <ul>
                <li>2023-10-01 10:00: Utilisateur connecté</li>
                <li>2023-10-01 09:45: Mise à jour effectuée</li>
            </ul>
        </section>
        <section id="reports" class="section">
            <h2>Rapports</h2>
            <button>Générer Rapport Mensuel</button>
            <button>Générer Rapport Annuel</button>
        </section>
    </main>
    <footer>
        <p>&copy; 2023 Tableau de Bord Admin. Tous droits réservés.</p>
    </footer>
</template>

<script>
 document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                alert('Action simulée : ' + btn.textContent);
            });
        });
</script>

<style>
 body { 
    font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f4f4f4; display: flex; }

        .sidebar { width: 200px; background-color: #007bff; color: white; height: 100vh; position: fixed; left: 0; top: 0; padding: 1rem; box-sizing: border-box; }

        .sidebar ul { list-style: none; padding: 0; margin: 0; }

        .sidebar li { margin: 1rem 0; }

        .sidebar a { color: white; text-decoration: none; padding: 0.5rem; display: block; border-radius: 3px; }

        .sidebar a:hover { background-color: #0056b3; }

        header { background-color: #333; color: white; padding: 1rem; text-align: center; margin-left: 200px; width: calc(100% - 200px); box-sizing: border-box; }
        main { padding: 2rem; margin-left: 200px; width: calc(100% - 200px); box-sizing: border-box; }
        .section { background: white; margin: 1rem 0; padding: 1rem; border-radius: 5px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        .stats { display: flex; justify-content: space-around; }

        .stat { text-align: center; }

        .stat h3 { margin: 0; color: #333; }

        .stat p { font-size: 2rem; color: #007bff; }

        table { width: 100%; border-collapse: collapse; }

        th, td { padding: 0.5rem; text-align: left; border-bottom: 1px solid #ddd; }
        th { 
            background-color: #f2f2f2; 
            color: #c54040;}

        button { 
            background-color: #007bff; 
            color: white; 
            border: none; 
            padding: 0.5rem 1rem; 
            cursor: pointer; 
            border-radius: 3px; 
        }
        button:hover { 
            background-color: #0056b3; 
        }

        footer { 
            text-align: center; 
            padding: 1rem; 
            background-color: #333; 
            color: white; 
            margin-left: 200px; 
            width: calc(100% - 200px);
            box-sizing: border-box; 
        }
    
</style>


