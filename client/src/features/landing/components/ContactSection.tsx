import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    tipoProyecto: "",
    mensaje: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ready for backend integration
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contacto" className="py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Contacto
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Hablemos de su{" "}
              <span className="gradient-text">Próximo Proyecto</span>
            </h2>
            <p className="text-muted-foreground">
              Complete el formulario y nuestro equipo se pondrá en contacto con
              usted en menos de 24 horas.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-border bg-card p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Nombre
                </label>
                <Input
                  placeholder="Su nombre completo"
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData({ ...formData, nombre: e.target.value })
                  }
                  className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Email de la Empresa
                </label>
                <Input
                  type="email"
                  placeholder="correo@empresa.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Teléfono
                </label>
                <Input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.telefono}
                  onChange={(e) =>
                    setFormData({ ...formData, telefono: e.target.value })
                  }
                  className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">
                  Tipo de Proyecto
                </label>
                <Select
                  onValueChange={(v) =>
                    setFormData({ ...formData, tipoProyecto: v })
                  }
                >
                  <SelectTrigger className="border-border bg-secondary text-foreground">
                    <SelectValue placeholder="Seleccione una opción" />
                  </SelectTrigger>
                  <SelectContent className="border-border bg-card">
                    <SelectItem value="software">Software a Medida</SelectItem>
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="landing">Landing Page</SelectItem>
                    <SelectItem value="gestion">Sistema de Gestión</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                Mensaje
              </label>
              <Textarea
                placeholder="Cuéntenos sobre su proyecto..."
                rows={5}
                value={formData.mensaje}
                onChange={(e) =>
                  setFormData({ ...formData, mensaje: e.target.value })
                }
                className="border-border bg-secondary text-foreground placeholder:text-muted-foreground"
                required
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="gradient-bg w-full border-0 font-semibold text-primary-foreground hover:opacity-90"
            >
              Enviar Mensaje
              <Send className="ml-2 h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
