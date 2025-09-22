import { useForm } from "react-hook-form";

export default function ReviewModal({ onClose, onSubmit }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50
    }}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{ background: "#171923", padding: 20, border: "1px solid #2a2f3a", borderRadius: 12, width: 360 }}
      >
        <h3>Add Review</h3>

        <label>Name</label>
        <input {...register("name", { required: true })} />
        {errors.name && <span style={{ color: "#f87171" }}>Name is required</span>}

        <label style={{ marginTop: 10 }}>Review</label>
        <textarea rows={4} {...register("review", { required: true })} />
        {errors.review && <span style={{ color: "#f87171" }}>Review is required</span>}

        <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={isSubmitting}>Submit</button>
        </div>
      </form>
    </div>
  );
}
