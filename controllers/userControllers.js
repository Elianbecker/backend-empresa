 
const { User } = require('../models');

const getUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: ['id', 'name', 'email'] });
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuario.', error });
  }
};

const updateUser = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

    await user.update({ name, email });
    res.json({ message: 'Usuario actualizado correctamente.', user });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario.', error });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado.' });

    await user.destroy();
    res.json({ message: 'Usuario eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario.', error });
  }
};

module.exports = { getUser, updateUser, deleteUser };
