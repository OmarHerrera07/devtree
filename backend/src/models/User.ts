import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document{
    handle: string
    name: string
    email: string
    password: string
    description: string
    image: string
    links: string
}

const propsString = {
    type: String,
    required: true,
    trim: true,
};
const userSchema = new Schema({
    handle: {
        ...propsString,
        lowercase: true,
        unique: true,

    },
    name: {
        ...propsString,
    },
    email: {
        ...propsString,
        lowercase: true,
        unique: true,
    },
    password: {
        ...propsString,
        trim: true
    },
    description: {
        type: String,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    links: {
        type: String,
        default: '[]'
    }
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;