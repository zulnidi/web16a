"use strict";

import * as generarInputs from './generarInputs.js';
import { asignarEventoPropiedad, asignarEventoAddListener} from './eventos.js';

// Inicialización de eventos
generarInputs.asignarEventoGenerarInputs();
asignarEventoPropiedad();
asignarEventoAddListener();
