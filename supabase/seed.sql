DO $$
    DECLARE
      test_user_id uuid := '00000000-0000-0000-0000-000000000000';
    BEGIN
      -- 2. Insere o usuário na tabela de autenticação
      INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
      ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        test_user_id,
        'authenticated',
        'authenticated',
        'test@email.com',
        crypt('senha123', gen_salt('bf')),
        current_timestamp,
        '{"provider":"email","providers":["email"]}',
        '{"name": "Usuário de Teste"}',
        current_timestamp,
        current_timestamp,
        '',
        '',
        '',
        ''
      );

      -- cria a identidade do usuário
      INSERT INTO auth.identities (
        id,
        user_id,
        provider_id,
        identity_data,
        provider,
        last_sign_in_at,
        created_at,
        updated_at
      ) VALUES (
        test_user_id,
        test_user_id,
        test_user_id,
        format('{"sub":"%s","email":"%s"}', test_user_id, 'test@email.com')::jsonb,
        'email',
        current_timestamp,
        current_timestamp,
        current_timestamp
      );
    END $$;
