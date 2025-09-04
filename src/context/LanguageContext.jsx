import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('classroom-language');
    return saved || 'ru';
  });

  useEffect(() => {
    localStorage.setItem('classroom-language', language);
  }, [language]);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const t = (key) => {
    const translations = {
      ru: {
        // Навигация
        'overview': 'Обзор',
        'my_courses': 'Мои курсы',
        'recent': 'Недавнее',
        'settings': 'Настройки',
        'back_to_courses': 'Назад к курсам',
        'assignments': 'Задания',
        'stream': 'Лента',
        'people': 'Участники',
        'grades': 'Оценки',
        
        // Действия
        'create_course': 'Создать курс',
        'create_assignment': 'Создать задание',
        'edit_assignment': 'Редактировать задание',
        'delete_course': 'Удалить курс',
        'attach_work': 'Прикрепить работу',
        'view_details': 'Подробнее',
        
        // Статусы
        'active': 'Активен',
        'completed': 'Завершено',
        'overdue': 'Просрочено',
        'due_today': 'Сдать сегодня',
        'due_tomorrow': 'Сдать завтра',
        'days_left': 'дней осталось',
        
        // Общие
        'teacher': 'Преподаватель',
        'student': 'Студент',
        'progress': 'Прогресс',
        'grade': 'Оценка',
        'due_date': 'Срок сдачи',
        'last_modified': 'Изменено',
        'attachments': 'Вложения',
        'no_attachments': 'Нет вложений',
        
        // Модальные окна
        'cancel': 'Отмена',
        'save': 'Сохранить',
        'close': 'Закрыть',
        'confirm': 'Подтвердить',
        
        // Уведомления
        'success': 'Успешно',
        'error': 'Ошибка',
        'warning': 'Предупреждение',
        'info': 'Информация'
      },
      en: {
        // Navigation
        'overview': 'Overview',
        'my_courses': 'My Courses',
        'recent': 'Recent',
        'settings': 'Settings',
        'back_to_courses': 'Back to Courses',
        'assignments': 'Assignments',
        'stream': 'Stream',
        'people': 'People',
        'grades': 'Grades',
        
        // Actions
        'create_course': 'Create Course',
        'create_assignment': 'Create Assignment',
        'edit_assignment': 'Edit Assignment',
        'delete_course': 'Delete Course',
        'attach_work': 'Attach Work',
        'view_details': 'View Details',
        
        // Statuses
        'active': 'Active',
        'completed': 'Completed',
        'overdue': 'Overdue',
        'due_today': 'Due Today',
        'due_tomorrow': 'Due Tomorrow',
        'days_left': 'days left',
        
        // General
        'teacher': 'Teacher',
        'student': 'Student',
        'progress': 'Progress',
        'grade': 'Grade',
        'due_date': 'Due Date',
        'last_modified': 'Last Modified',
        'attachments': 'Attachments',
        'no_attachments': 'No attachments',
        
        // Modals
        'cancel': 'Cancel',
        'save': 'Save',
        'close': 'Close',
        'confirm': 'Confirm',
        
        // Notifications
        'success': 'Success',
        'error': 'Error',
        'warning': 'Warning',
        'info': 'Information'
      }
    };

    return translations[language]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
