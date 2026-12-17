# x86-64 Linux Assembly — Dosyadaki kelimeleri sayar (zero-libc, doğrudan syscall)
# Derleme: as bench/wc_asm.s -o bench/wc_asm.o && ld bench/wc_asm.o -o bench/wc_asm

.section .bss
    .lcomm buf, 65536
    .lcomm outbuf, 32

.section .text
.global _start

_start:
    cmpq    $2, (%rsp)              # argc < 2 ise hata ile çık
    jl      .exit_err

    # open(argv[1], O_RDONLY, 0)
    movq    $2, %rax                # sys_open
    movq    16(%rsp), %rdi          # argv[1]
    xorq    %rsi, %rsi              # O_RDONLY = 0
    xorq    %rdx, %rdx
    syscall
    testq   %rax, %rax
    js      .exit_err
    movq    %rax, %r12              # %r12 = fd

    xorq    %r13, %r13              # %r13 = kelime sayacı
    xorl    %r14d, %r14d            # %r14d = in_word (0 veya 1)

.read_loop:
    # read(fd, buf, 65536)
    xorq    %rax, %rax              # sys_read = 0
    movq    %r12, %rdi
    leaq    buf(%rip), %rsi
    movq    $65536, %rdx
    syscall
    testq   %rax, %rax
    jle     .read_done

    leaq    buf(%rip), %rsi         # %rsi = mevcut bayt
    leaq    (%rsi, %rax), %rcx      # %rcx = tampon sonu

.byte_loop:
    movzbl  (%rsi), %eax
    cmpb    $0x20, %al              # ' '
    je      .is_ws
    subb    $0x09, %al              # '\t'..'\r' (0x09..0x0d)
    cmpb    $4, %al
    jbe     .is_ws

    testl   %r14d, %r14d            # yeni kelime başlangıcı mı?
    jnz     .next_byte
    movl    $1, %r14d
    incq    %r13
    jmp     .next_byte

.is_ws:
    xorl    %r14d, %r14d

.next_byte:
    incq    %rsi
    cmpq    %rcx, %rsi
    jb      .byte_loop
    jmp     .read_loop

.read_done:
    # close(fd)
    movq    $3, %rax                # sys_close
    movq    %r12, %rdi
    syscall

    # %r13 sayısını ASCII ondalığa çevir
    leaq    outbuf+31(%rip), %rdi
    movb    $10, (%rdi)             # '\n'
    movq    %r13, %rax
    movq    $10, %rbx

.itoa_loop:
    xorq    %rdx, %rdx
    divq    %rbx
    addb    $'0', %dl
    decq    %rdi
    movb    %dl, (%rdi)
    testq   %rax, %rax
    jnz     .itoa_loop

    # write(1, ptr, len)
    leaq    outbuf+32(%rip), %rdx
    subq    %rdi, %rdx              # %rdx = uzunluk
    movq    %rdi, %rsi              # %rsi = metin başlangıcı
    movq    $1, %rax                # sys_write
    movq    $1, %rdi                # stdout
    syscall

    # exit(0)
    movq    $60, %rax               # sys_exit
    xorq    %rdi, %rdi
    syscall

.exit_err:
    movq    $60, %rax
    movq    $1, %rdi
    syscall
