import { Router } from 'express';
import { prisma } from '../prisma';
const router = Router();

router.post('/', async (req, res) => {
  try {
    // Recibimos los campos específicos de GEPI Software
    const { nombre, email, telefono, tipoProyecto, mensaje } = req.body;

    // 1. Validación básica (teléfono lo dejamos opcional)
    if (!nombre || !email || !tipoProyecto || !mensaje) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    // 2. Guardar en PostgreSQL (usando el nuevo modelo ContactoWeb de Prisma)
    const newLead = await prisma.contactoWeb.create({
      data: {
        nombre,
        email,          // Email de la Empresa
        telefono: telefono || null,
        tipoProyecto,   // Ej: "Landing Page", "Sistemas de Gestión", etc.
        mensaje
      }
    });

    res.status(201).json({ message: 'Consulta B2B recibida con éxito', lead: newLead });
  } catch (error) {
    console.error('Error al guardar el contacto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

export default router;