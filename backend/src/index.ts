// const express = require('express');
import colors from "colors";
import server from "./server";

const port = process.env.PORT || 4000;

server.listen(port, () => {
     console.log( colors.bgBlue.magenta.italic('Servidor fucncionando en el puerto: '), port );
     
});
