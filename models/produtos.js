import { DataTypes } from "sequelize";
import { sequelize } from "./banco.js";

//criar tabela

export const Produto = sequelize.define('produtos', {
    nome: {
        type: DataTypes.STRING,

        allowNull: false,
    },
    preco: {
        type: DataTypes.DOUBLE,

        allowNull: false,
    },
    descricao: {
        type: DataTypes.TEXT,

        allowNull: false,
    },
})

//Focar a criação do produto

Produto.sync({force: false})