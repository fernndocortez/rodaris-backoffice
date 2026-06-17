import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Box,
  Typography,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

import Section from "../../components/Modal/Section";
import ModalHeader from "../../components/Modal/Header";

import SmallSelect from "../../components/Inputs/SmallSelect";
import SmallInput from "../../components/Inputs/SmallInput";
import ModalActions from "../../components/Modal/Actions";


export default function UserRegisterModal({ open, onClose }: any) {
  const [form, setForm] = useState({
    method: "Supervised",
    baseModel: "",
    suffix: "",
    seed: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "18px",
          p: 0,
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb"
        }
      }}
    >
      <ModalHeader title="Create a fine-tuned model" onClose={onClose} />

      <DialogContent sx={{ px: 3, py: 2, maxHeight: "70vh", overflowY: "auto" }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4, pt: 2 }}>

          <Section
            title="Method"
            description="Specify the method to be used for fine-tuning."
          >
            <SmallSelect
              name="method"
              value={form.method}
              onChange={handleChange}
              options={[
                { value: "Supervised", label: "Supervised" },
              ]}
            />
          </Section>

          <Section title="Base Model">
            <SmallSelect
              name="baseModel"
              value={form.baseModel}
              onChange={handleChange}
              displayEmpty
              options={[
                { value: "gpt-4.1", label: "gpt-4.1" },
                { value: "gpt-4.1-mini", label: "gpt-4.1-mini" },
              ]}
            />
          </Section>

          <Section
            title="Suffix"
            description="Add a custom suffix that will be appended to the model name."
          >
            <SmallInput
              placeholder="my-experiment"
              name="suffix"
              value={form.suffix}
              onChange={handleChange}
            />
          </Section>

          <Section
            title="Seed"
            description="The seed controls the reproducibility of the job."
          >
            <SmallInput
              placeholder="Random"
              name="seed"
              value={form.seed}
              onChange={handleChange}
            />
          </Section>
          <Section
            title="Seed"
            description="The seed controls the reproducibility of the job."
          >
            <SmallInput
              placeholder="Random"
              name="seed"
              value={form.seed}
              onChange={handleChange}
            />
          </Section>
          <Section
            title="Seed"
            description="The seed controls the reproducibility of the job."
          >
            <SmallInput
              placeholder="Random"
              name="seed"
              value={form.seed}
              onChange={handleChange}
            />
          </Section>
          <Section
            title="Seed"
            description="The seed controls the reproducibility of the job."
          >
            <SmallInput
              placeholder="Random"
              name="seed"
              value={form.seed}
              onChange={handleChange}
            />
          </Section>
          <Section
            title="Seed"
            description="The seed controls the reproducibility of the job."
          >
            <SmallInput
              placeholder="Random"
              name="seed"
              value={form.seed}
              onChange={handleChange}
            />
          </Section>

          
        </Box>
        
      </DialogContent>
      <ModalActions
            onCancel={onClose}
            onSubmit={() => console.log("submit")}
            cancelLabel="Cancelar"
            submitLabel="Guardar"
          />
    </Dialog>
  );
}

