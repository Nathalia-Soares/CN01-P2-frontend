import React, { useState } from 'react';
import './StudentForm.css';
import { API_ENDPOINTS } from '../config/api';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    nome_completo: '',
    usuario_acesso: '',
    senha: '',
    email_aluno: '',
    observacao: ''
  });

  const [fotoFile, setFotoFile] = useState(null);
  const [fotoPreview, setFotoPreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  // Função de validação
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'nome_completo':
        if (!value.trim()) {
          error = 'Nome completo é obrigatório';
        } else if (value.trim().length < 3) {
          error = 'Nome deve ter pelo menos 3 caracteres';
        }
        break;

      case 'usuario_acesso':
        if (!value.trim()) {
          error = 'Usuário de acesso é obrigatório';
        } else if (value.trim().length < 4) {
          error = 'Usuário deve ter pelo menos 4 caracteres';
        } else if (!/^[a-zA-Z0-9_]+$/.test(value)) {
          error = 'Usuário deve conter apenas letras, números e underscore';
        }
        break;

      case 'senha':
        if (!value) {
          error = 'Senha é obrigatória';
        } else if (value.length < 6) {
          error = 'Senha deve ter pelo menos 6 caracteres';
        }
        break;

      case 'email_aluno':
        if (!value.trim()) {
          error = 'E-mail é obrigatório';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'E-mail inválido';
        }
        break;

      case 'observacao':
        // Campo opcional, sem validação obrigatória
        break;

      default:
        break;
    }

    return error;
  };

  // Validar todos os campos
  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'observacao') { // observação é opcional
        const error = validateField(key, formData[key]);
        if (error) {
          newErrors[key] = error;
        }
      }
    });
    return newErrors;
  };

  // Handler para mudanças nos inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validar campo enquanto digita (se já foi tocado)
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  // Handler para mudança de arquivo (foto)
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validar tipo de arquivo
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          foto: 'Apenas imagens são permitidas (JPEG, PNG, GIF, WEBP)'
        }));
        return;
      }

      // Validar tamanho (5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          foto: 'A imagem deve ter no máximo 5MB'
        }));
        return;
      }

      setFotoFile(file);
      setErrors(prev => ({ ...prev, foto: '' }));

      // Criar preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handler para remover foto
  const handleRemoveFoto = () => {
    setFotoFile(null);
    setFotoPreview(null);
    setErrors(prev => ({ ...prev, foto: '' }));
  };

  // Handler para quando o campo perde o foco
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Handler para submit do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Marcar todos os campos como tocados
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Validar todos os campos
    const formErrors = validateForm();
    setErrors(formErrors);

    // Se houver erros, não submeter
    if (Object.keys(formErrors).length > 0) {
      setSubmitStatus({
        type: 'error',
        message: 'Por favor, corrija os erros no formulário'
      });
      return;
    }

    // Submeter dados para a API
    try {
      setSubmitStatus({
        type: 'info',
        message: 'Enviando dados...'
      });

      // Criar FormData para enviar arquivo
      const formDataToSend = new FormData();
      formDataToSend.append('nome_completo', formData.nome_completo);
      formDataToSend.append('usuario_acesso', formData.usuario_acesso);
      formDataToSend.append('senha', formData.senha);
      formDataToSend.append('email_aluno', formData.email_aluno);
      formDataToSend.append('observacao', formData.observacao);
      
      if (fotoFile) {
        formDataToSend.append('foto', fotoFile);
      }

      const response = await fetch(API_ENDPOINTS.ALUNOS, {
        method: 'POST',
        body: formDataToSend
      });

      const data = await response.json();

      if (response.ok && data.sucesso) {
        setSubmitStatus({
          type: 'success',
          message: data.mensagem || 'Aluno cadastrado com sucesso!'
        });

        // Limpar formulário após 2 segundos
        setTimeout(() => {
          setFormData({
            nome_completo: '',
            usuario_acesso: '',
            senha: '',
            email_aluno: '',
            observacao: ''
          });
          setFotoFile(null);
          setFotoPreview(null);
          setTouched({});
          setErrors({});
          setSubmitStatus(null);
        }, 2000);
      } else {
        // Tratamento de erros do servidor
        if (data.erros && Array.isArray(data.erros)) {
          // Erros de validação do servidor
          const serverErrors = {};
          data.erros.forEach(erro => {
            serverErrors[erro.campo] = erro.mensagem;
          });
          setErrors(serverErrors);
        }
        
        setSubmitStatus({
          type: 'error',
          message: data.mensagem || 'Erro ao cadastrar aluno'
        });
      }

    } catch (error) {
      console.error('Erro ao enviar dados:', error);
      setSubmitStatus({
        type: 'error',
        message: 'Erro de conexão com o servidor. Verifique se o backend está rodando.'
      });
    }
  };

  return (
    <div className="student-form-container">
      <div className="form-card">
        <h1 className="form-title">Cadastro de Aluno</h1>
        <p className="form-subtitle">Preencha os dados do aluno abaixo</p>

        {submitStatus && (
          <div className={`alert alert-${submitStatus.type}`}>
            {submitStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Nome Completo */}
          <div className="form-group">
            <label htmlFor="nome_completo" className="form-label">
              Nome Completo <span className="required">*</span>
            </label>
            <input
              type="text"
              id="nome_completo"
              name="nome_completo"
              className={`form-input ${errors.nome_completo && touched.nome_completo ? 'input-error' : ''}`}
              value={formData.nome_completo}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Digite o nome completo do aluno"
            />
            {errors.nome_completo && touched.nome_completo && (
              <span className="error-message">{errors.nome_completo}</span>
            )}
          </div>

          {/* Usuário de Acesso */}
          <div className="form-group">
            <label htmlFor="usuario_acesso" className="form-label">
              Usuário de Acesso <span className="required">*</span>
            </label>
            <input
              type="text"
              id="usuario_acesso"
              name="usuario_acesso"
              className={`form-input ${errors.usuario_acesso && touched.usuario_acesso ? 'input-error' : ''}`}
              value={formData.usuario_acesso}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Digite o usuário de acesso"
            />
            {errors.usuario_acesso && touched.usuario_acesso && (
              <span className="error-message">{errors.usuario_acesso}</span>
            )}
          </div>

          {/* Senha */}
          <div className="form-group">
            <label htmlFor="senha" className="form-label">
              Senha <span className="required">*</span>
            </label>
            <input
              type="password"
              id="senha"
              name="senha"
              className={`form-input ${errors.senha && touched.senha ? 'input-error' : ''}`}
              value={formData.senha}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Digite a senha"
            />
            {errors.senha && touched.senha && (
              <span className="error-message">{errors.senha}</span>
            )}
          </div>

          {/* E-mail */}
          <div className="form-group">
            <label htmlFor="email_aluno" className="form-label">
              E-mail <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email_aluno"
              name="email_aluno"
              className={`form-input ${errors.email_aluno && touched.email_aluno ? 'input-error' : ''}`}
              value={formData.email_aluno}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Digite o e-mail do aluno"
            />
            {errors.email_aluno && touched.email_aluno && (
              <span className="error-message">{errors.email_aluno}</span>
            )}
          </div>

          {/* Observação */}
          <div className="form-group">
            <label htmlFor="observacao" className="form-label">
              Observação
            </label>
            <textarea
              id="observacao"
              name="observacao"
              className="form-textarea"
              value={formData.observacao}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Digite observações adicionais (opcional)"
              rows="4"
            />
          </div>

          {/* Foto */}
          <div className="form-group">
            <label htmlFor="foto" className="form-label">
              Foto do Aluno
            </label>
            <input
              type="file"
              id="foto"
              name="foto"
              accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
              onChange={handleFileChange}
              className="form-input-file"
            />
            {errors.foto && (
              <span className="error-message">{errors.foto}</span>
            )}
            
            {/* Preview da foto */}
            {fotoPreview && (
              <div className="foto-preview">
                <img src={fotoPreview} alt="Preview" />
                <button 
                  type="button" 
                  onClick={handleRemoveFoto}
                  className="remove-foto-button"
                >
                  ✕ Remover foto
                </button>
              </div>
            )}
          </div>

          {/* Botão Submit */}
          <button type="submit" className="submit-button">
            Cadastrar Aluno
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
