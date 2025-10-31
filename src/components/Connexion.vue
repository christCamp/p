<template>
    <form action="">
        <div>
            <h1>Connexion</h1>
            <p> <label for="Nom">Nom :</label> <input type="text" name="nom"></p>
            <p><label for="Mot de passe"> Mot de passe :</label> <input type="text" name="psw"></p>
        </div>
        <button>Connexion</button>
    </form>    

</template>

<script>

</script>

<style>
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
body{
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f4f4f4;
    color: #333;
    line-height: 1.6;
}
form{
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 40%;
    margin-top: 40%;
    padding: 20px;
    background: #fff;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.3);

}
form button{
    display: block;
    width: 100%;
    padding: 10px;
    background: #20ab40;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}
botton :hover{
    background-color: #04240b;
}
h1{
    text-align: center;
    margin-bottom: 20px;
}
form div input{
    margin-bottom: 15px;
    padding: 10px;
    width: 100%;

}
form div label{
    font-size: 24px;
    display: flex;
    margin-bottom: 5px;
}

</style>
