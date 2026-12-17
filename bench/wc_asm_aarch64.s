// ARM64 (aarch64) Linux Assembly — Dosyadaki kelimeleri sayar (zero-libc, doğrudan syscall)

.section .bss
    .lcomm buf, 65536
    .lcomm outbuf, 32

.section .text
.global _start

_start:
    ldr     x0, [sp]                // argc
    cmp     x0, #2
    b.lt    .exit_err

    // openat(AT_FDCWD=-100, argv[1], O_RDONLY=0, 0)
    mov     x8, #56                 // sys_openat
    mov     x0, #-100               // AT_FDCWD
    ldr     x1, [sp, #16]           // argv[1]
    mov     x2, #0                  // O_RDONLY
    mov     x3, #0
    svc     #0
    cmp     x0, #0
    b.lt    .exit_err
    mov     x19, x0                 // x19 = fd

    mov     x20, #0                 // x20 = kelime sayacı
    mov     w21, #0                 // w21 = in_word

.read_loop:
    mov     x8, #63                 // sys_read
    mov     x0, x19
    adrp    x1, buf
    add     x1, x1, :lo12:buf
    mov     x2, #65536
    svc     #0
    cmp     x0, #0
    b.le    .read_done

    adrp    x1, buf
    add     x1, x1, :lo12:buf
    add     x2, x1, x0              // tampon sonu

.byte_loop:
    ldrb    w3, [x1], #1
    cmp     w3, #0x20
    b.eq    .is_ws
    sub     w4, w3, #0x09
    cmp     w4, #4
    b.ls    .is_ws

    cbnz    w21, .next_byte
    mov     w21, #1
    add     x20, x20, #1
    b       .next_byte

.is_ws:
    mov     w21, #0

.next_byte:
    cmp     x1, x2
    b.lo    .byte_loop
    b       .read_loop

.read_done:
    mov     x8, #57                 // sys_close
    mov     x0, x19
    svc     #0

    adrp    x1, outbuf
    add     x1, x1, :lo12:outbuf
    add     x1, x1, #31
    mov     w2, #10
    strb    w2, [x1]
    mov     x3, x20
    mov     x4, #10

.itoa_loop:
    udiv    x5, x3, x4
    msub    x6, x5, x4, x3
    add     w6, w6, #'0'
    sub     x1, x1, #1
    strb    w6, [x1]
    mov     x3, x5
    cbnz    x3, .itoa_loop

    adrp    x2, outbuf
    add     x2, x2, :lo12:outbuf
    add     x2, x2, #32
    sub     x2, x2, x1

    mov     x8, #64                 // sys_write
    mov     x0, #1
    svc     #0

    mov     x8, #93                 // sys_exit
    mov     x0, #0
    svc     #0

.exit_err:
    mov     x8, #93
    mov     x0, #1
    svc     #0
