 const screen_inicio = document.getElementById('screen_inicio')
        const screen_perfil = document.getElementById('screen_perfil')
        const screen_mensajes = document.getElementById('screen_mensajes')

        function iraperfil(){
            screen_inicio.style.display="none";
            screen_perfil.style.display="block";
            screen_mensajes.style.display="none";
            window.scrollTo(0,0);
        }

        function irainicio(){
            screen_inicio.style.display="block";
            screen_perfil.style.display="none";
            screen_mensajes.style.display="none";
            window.scrollTo(0,0);
        }

        function iramensajes(){
            screen_inicio.style.display="none";
            screen_perfil.style.display="none";
            screen_mensajes.style.display="block";
            window.scrollTo(0,0);
        }