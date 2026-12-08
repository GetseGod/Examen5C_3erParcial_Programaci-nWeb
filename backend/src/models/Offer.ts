import { DataTypes, type Model } from "sequelize"
import sequelizeConnection from "../conf/sequelize.connection"

const sequelize = sequelizeConnection.getSequelize()

interface OfferI extends Model {
    id: number
    name: string
    code: string
    discountPercentage: number
    isUsed: boolean
    createdAt: Date
    updatedAt: Date
}

const Offer = sequelize.define<OfferI>("Offer", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [1, 255]
        }
    },
    // MySQL mantiene este código único también después de marcar una oferta como usada.
    code: {
        type: DataTypes.STRING(6),
        allowNull: false,
        unique: true,
        validate: {
            is: /^\d{6}$/
        }
    },
    discountPercentage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 100,
            isInt: true
        }
    },
    // Toda oferta nueva queda disponible.
    isUsed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    timestamps: true,
    hooks: {
        beforeValidate: (offer) => {
            // Quita espacios externos antes de validar y guardar el nombre.
            if (typeof offer.name === "string") offer.name = offer.name.trim()
        }
    }
})

export default Offer
