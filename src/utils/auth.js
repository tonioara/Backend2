import bcrypt from 'bcrypt';

//hashPassword: función que recibe una contraseña y devuelve la contraseña hasheada utilizando bcrypt. El número de saltos (saltRounds) se establece en 10, lo que proporciona un buen equilibrio entre seguridad y rendimiento.
export const hashPassword = async (password) => {
    const saltRounds = await bcrypt.genSalt(10);

    return await bcrypt.hash(password, saltRounds);
}
//comparePassword: función que recibe una contraseña sin hashear y una contraseña hasheada, y utiliza bcrypt para comparar ambas contraseñas. Devuelve true si las contraseñas coinciden y false en caso contrario.
export const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
}   
